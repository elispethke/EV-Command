// Confere no Firestore Emulator que o perfil users/{uid} foi gravado para o e-mail do teste.
var url = 'http://127.0.0.1:8080/v1/projects/ev-command-app/databases/(default)/documents/users';
var res = http.get(url, { headers: { Authorization: 'Bearer owner' } }); // "owner" = bypass das regras no emulador
var docs = (json(res.body).documents) || [];
var doc = docs.filter(function (d) { return d.fields && d.fields.email && d.fields.email.stringValue === EMAIL; })[0];
if (!doc) throw new Error('Perfil nao encontrado no Firestore para ' + EMAIL);
if (doc.fields.provider.stringValue !== 'password') throw new Error('provider inesperado');
if (doc.fields.fullName.stringValue !== 'E2E Driver') throw new Error('fullName inesperado');
if (doc.fields.password || doc.fields.confirmPassword) throw new Error('senha NAO pode ser gravada no Firestore');
output.profileOk = true;
