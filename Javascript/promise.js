function setTimeoutPromise(delay) {
    return new Promise((res, rej) => {
        setTimeout(() => {
            res();
        }, delay);
    })
}

setTimeoutPromise(1000).then(() => console.log("this is callback"));
setTimeoutPromise(2000).then(() => console.log("again after 1000ms "));
