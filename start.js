let date1 = new Date('2025-01-01');
let date2 = new Date('2025-01-10');

// 밀리초 단위 차이 계산
let diffMSec = date2.getTime() - date1.getTime();
// 일(day) 단위로 변환
let diffDate = diffMSec / (1000 * 60 * 60 * 24);

console.log(diffDate); // 9
