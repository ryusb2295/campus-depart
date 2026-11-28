import {minutes} from './planner.mjs';

export function nextCourse(courses,selectedDate,today,currentMinute){
 const ordered=[...courses].sort((a,b)=>minutes(a.start)-minutes(b.start));
 return selectedDate===today?ordered.find(course=>minutes(course.end)>currentMinute)??null:ordered[0]??null;
}
