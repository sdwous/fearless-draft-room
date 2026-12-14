
import assert from 'node:assert';import {createRequire} from 'node:module';
const {Series,scoreComp,POOL}=createRequire(import.meta.url)('./app.js');
const s=new Series();s.pick(0,'blue','Ahri');s.pick(0,'red','Jinx');
assert.throws(()=>s.pick(1,'blue','Ahri'),/fearless-locked/);
assert.throws(()=>s.pick(0,'red','Ahri'),/already picked/);
s.pick(1,'blue','Orianna');assert.ok(s.coachSheet(0).includes('Locked next game: Ahri, Jinx'));
assert.ok(scoreComp(POOL.slice(0,5)).score>0);
console.log('cloud9 tests OK');
