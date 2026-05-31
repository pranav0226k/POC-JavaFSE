function addEvent(name) {
    console.log(name);
}
function tracker() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const total =
    tracker();