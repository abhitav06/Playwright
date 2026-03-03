const junk = "%#&*619BuAyakaBuAyaka#*($(&Yo@*619";

const goody = junk.replace(/[^a-zA-Z0-9]/g, '');

console.info(`Before remove junk:  ${junk}`)
console.info(`After remove junk:  ${goody}`)