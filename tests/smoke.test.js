const test = require('node:test');
const assert = require('node:assert/strict');
const { scryptSync } = require('node:crypto');
const { handler } = require('../netlify/functions/api');
const { readCollection } = require('../src/data');
function request(path, method = 'GET', body = null, extraHeaders = {}) {
  return handler({ httpMethod: method, path, headers: { host: 'localhost', 'content-type': 'application/json', ...extraHeaders }, queryStringParameters: null, body, isBase64Encoded: false, requestContext: { identity: {} } }, {});
}
test('Health works through public and function paths', async () => {
  for (const path of ['/api/v1/health', '/.netlify/functions/api/v1/health']) {
    const response = await request(path);
    assert.equal(response.statusCode, 200);
    assert.equal(JSON.parse(response.body).data.service, 'sekolahlab-api');
  }
});
test('Unknown route, invalid JSON, and CORS preflight', async () => {
  assert.equal((await request('/api/v1/missing')).statusCode,404);
  assert.equal((await request('/api/v1/auth/login','POST','{')).statusCode,400);
  const preflight = await request('/api/v1/students/1','OPTIONS',null, { origin:'https://frontend.example', 'access-control-request-method':'PATCH' });
  assert.equal(preflight.statusCode,204);
  assert.equal(preflight.headers['access-control-allow-origin'],'*');
});
test('Fixtures have expected counts, valid relations, unique IDs and avatar URLs', () => {
  const counts = {users:10,students:30,teachers:10,subjects:10,news:10,classes:13,majors:10,menus:10,bakeries:10,comics:10,contacts:12,chats:10};
  const data = Object.fromEntries(Object.keys(counts).map(name => [name,readCollection(name)]));
  for(const [name,count] of Object.entries(counts)) {
    assert.equal(data[name].length,count,name);
    assert.ok(data[name].length >= 10, name);
    assert.equal(new Set(data[name].map(x=>x.id)).size,count,name);
  }
  const exists=(name,id)=>data[name].some(x=>x.id===id);
  for(const s of data.students){ assert.ok(exists('classes',s.class_id));assert.ok(s.user_id===null||exists('users',s.user_id)); }
  for(const t of data.teachers){ assert.ok(t.subject_ids.every(id=>exists('subjects',id)));assert.ok(t.user_id===null||exists('users',t.user_id)); }
  for(const c of data.classes){ assert.ok(exists('majors',c.major_id));assert.ok(exists('teachers',c.homeroom_teacher_id)); }
  for(const n of data.news){assert.ok(exists('users',n.author_id));assert.equal(new URL(n.image_url).protocol,'https:');}
  for(const c of data.chats){
    assert.ok(exists('contacts',c.contact_id));assert.ok(c.messages.length>0);
    for(const [i,msg] of c.messages.entries()){
      assert.ok(['me','contact'].includes(msg.sender));assert.ok(msg.text.length>0);assert.equal(typeof msg.is_read,'boolean');
      assert.ok(!Number.isNaN(Date.parse(msg.sent_at)));if(i) assert.ok(msg.sent_at>c.messages[i-1].sent_at);
    }
  }
  assert.equal(new Set(data.chats.map(c=>c.contact_id)).size,data.chats.length);
  const messageIds=data.chats.flatMap(c=>c.messages.map(m=>m.id));assert.equal(new Set(messageIds).size,messageIds.length);
  for(const c of data.contacts){assert.ok(['online','offline'].includes(c.status));assert.equal(c.last_seen_at===null,c.status==='online');assert.equal(new URL(c.avatar_url).hostname,'api.dicebear.com');}
  assert.equal(new Set(data.contacts.map(c=>c.avatar_url)).size,data.contacts.length);
  for(const c of data.comics){
    assert.ok(['manga','comic'].includes(c.type));assert.ok(['action','adventure','fantasy','mystery','slice-of-life'].includes(c.genre));
    assert.ok(Number.isInteger(c.price)&&c.price>0);assert.equal(c.currency,'IDR');assert.ok(Number.isInteger(c.pages)&&c.pages>0);
    assert.ok(c.rating>=0&&c.rating<=5);assert.equal(typeof c.is_available,'boolean');assert.equal(new URL(c.image_url).hostname,'images.unsplash.com');
  }
  for(const b of data.bakeries){
    assert.ok(['cake','bakery'].includes(b.type));assert.ok(['slice','pcs','cup'].includes(b.unit));
    assert.ok(Number.isInteger(b.price)&&b.price>0);assert.equal(b.currency,'IDR');assert.equal(typeof b.is_available,'boolean');
    assert.ok(Array.isArray(b.ingredients)&&b.ingredients.length>0);assert.equal(new URL(b.image_url).hostname,'images.unsplash.com');
  }
  for(const m of data.menus){
    assert.ok(['coffee','non-coffee'].includes(m.type));assert.ok(['hot','iced'].includes(m.temperature));
    assert.ok(Number.isInteger(m.price)&&m.price>0);assert.equal(m.currency,'IDR');assert.equal(typeof m.is_available,'boolean');
    assert.ok(Array.isArray(m.ingredients)&&m.ingredients.length>0);assert.equal(new URL(m.image_url).hostname,'images.unsplash.com');
  }
  const photos=[...data.students,...data.teachers].map(x=>x.photo_url);
  assert.equal(new Set(photos).size,photos.length);
  assert.ok(photos.every(url=>new URL(url).hostname==='api.dicebear.com'));
  for(const user of data.users){ const [scheme,salt,hash]=user.password_hash.split('$');assert.equal(scheme,'scrypt');assert.equal(scryptSync('Belajar123!',salt,64).toString('hex'),hash);assert.equal(user.password,undefined); }
});
test('Reading fixtures provides an isolated copy', () => {
  const students=readCollection('students');students[0].name='Changed';
  assert.equal(readCollection('students')[0].name,'Alya Putri');
});

test('All classes, majors, subjects and linked demo profiles are represented consistently', () => {
  const names=['users','students','teachers','classes','majors','subjects','news','menus','bakeries','comics','contacts','chats'];
  const data=Object.fromEntries(names.map(name=>[name,readCollection(name)]));
  for(const major of data.majors) assert.ok(data.classes.some(row=>row.major_id===major.id));
  for(const group of data.classes) assert.ok(data.students.some(row=>row.class_id===group.id));
  for(const subject of data.subjects) assert.ok(data.teachers.some(row=>row.subject_ids.includes(subject.id)));
  for(const user of data.users.filter(row=>row.role!=='admin')) {
    const profiles=data[user.role==='teacher'?'teachers':'students'].filter(row=>row.user_id===user.id);
    assert.equal(profiles.length,1);
    assert.equal(profiles[0].name,user.name);
    assert.equal(profiles[0].photo_url,user.photo_url);
  }
  for(const [name,field] of [['users','email'],['students','nis'],['teachers','teacher_code'],['subjects','code'],['majors','code'],['news','slug'],['menus','slug'],['bakeries','slug'],['comics','slug'],['contacts','phone']]) {
    assert.equal(new Set(data[name].map(row=>row[field])).size,data[name].length, name+' '+field);
  }
  assert.ok(data.users.every(user=>user.email.endsWith('@sekolahlab.com')));
});
