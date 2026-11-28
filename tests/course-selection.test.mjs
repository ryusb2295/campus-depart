import test from 'node:test';
import assert from 'node:assert/strict';
import {nextCourse} from '../src/course-selection.mjs';

const classes=[{start:'09:00',end:'10:00',name:'첫 수업'},{start:'13:00',end:'14:00',name:'다음 수업'}];
test('today selects the next unfinished class',()=>{
 assert.equal(nextCourse(classes,'2026-11-28','2026-11-28',600)?.name,'다음 수업');
 assert.equal(nextCourse(classes,'2026-11-28','2026-11-28',840),null);
});
test('other dates keep the first class regardless of current time',()=>{
 assert.equal(nextCourse(classes,'2026-11-29','2026-11-28',840)?.name,'첫 수업');
});
