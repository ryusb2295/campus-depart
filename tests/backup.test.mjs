import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBackup,parseBackup} from '../src/backup.mjs';

const route={from:'반월당',to:'영남대',line:'2호선',school:'학교',homeWalk:10,campusWalk:15,platform:3,buffer:10,ride:35};
const courses=[{id:'course-1',day:1,name:'수업',start:'09:00',end:'10:00',room:'101호'}];

test('backup restores schedule and personal settings',()=>{
 const value=makeBackup({courses,route,cancelled:['2026-11-30:course-1'],manualTimes:'08:30, 08:40'});
 assert.deepEqual(parseBackup(JSON.parse(JSON.stringify(value))),{courses,route,cancelled:value.cancelled,manualTimes:value.manualTimes});
});
test('older backup remains restorable',()=>{
 assert.deepEqual(parseBackup({courses,route}),{courses,route,cancelled:[],manualTimes:''});
});
test('invalid course times are rejected',()=>{
 assert.throws(()=>parseBackup({courses:[{...courses[0],end:'oops'}],route}));
 assert.throws(()=>parseBackup({courses:[courses[0],courses[0]],route}));
});
