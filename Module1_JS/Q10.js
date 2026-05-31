function greet(name = "Guest") {
    console.log(name);
}

const event = {
    title: "Music Show"
};
const { title } = event;
const cloned = [...[1,2,3]];