const events = [];
events.push("Music Event");
const music =
    events.filter(event =>
        event.includes("Music"));
const formatted =
    events.map(event =>
        `Workshop on ${event}`);