const time=value=>typeof value==='string'&&/^\d{2}:\d{2}$/.test(value)&&Number(value.slice(0,2))<24&&Number(value.slice(3))<60;
const minute=value=>Number(value.slice(0,2))*60+Number(value.slice(3));

export function makeBackup({courses,route,cancelled,manualTimes}){
 return {version:2,courses,route,cancelled,manualTimes};
}

export function parseBackup(value){
 if(!value||typeof value!=='object'||!Array.isArray(value.courses)||!value.route||typeof value.route!=='object')throw Error('invalid backup');
 const ids=new Set();
 for(const course of value.courses){
  if(!course||typeof course.id!=='string'||!course.id||ids.has(course.id)||!Number.isInteger(course.day)||course.day<0||course.day>6||typeof course.name!=='string'||!course.name.trim()||course.name.length>80||typeof course.room!=='string'||course.room.length>80||!time(course.start)||!time(course.end)||minute(course.start)<480||minute(course.end)>1260||minute(course.end)<=minute(course.start))throw Error('invalid course');
  ids.add(course.id);
 }
 const route=value.route;
 if(!['homeWalk','campusWalk','platform','buffer','ride'].every(key=>Number.isFinite(route[key])&&route[key]>=0&&route[key]<=180)||!['school','from','to','line'].every(key=>typeof route[key]==='string')||route.from.length>80||route.to.length>80||route.school.length>80)throw Error('invalid route');
 const cancelled=value.cancelled??[];
 const manualTimes=value.manualTimes??'';
 if(!Array.isArray(cancelled)||!cancelled.every(item=>typeof item==='string'&&/^\d{4}-\d{2}-\d{2}:.+$/.test(item))||typeof manualTimes!=='string'||manualTimes.length>10000)throw Error('invalid settings');
 return {courses:value.courses,route,cancelled,manualTimes};
}
