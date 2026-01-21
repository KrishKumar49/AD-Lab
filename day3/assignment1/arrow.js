const One = () => {
    console.log("one");
}

const Two = () => {
    console.log("two");
}

const Three = () => {
    console.log("three");
    One();
    Two();
}

const Four = () => {
    console.log("four");
    setTimeout(One, 1);
    setTimeout(Three, 0);
}

Four();