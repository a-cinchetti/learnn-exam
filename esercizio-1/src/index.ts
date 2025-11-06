for (let i = 1; i <= 100; i++) {
   console.log(fooBarValue(i));
}

function fooBarValue(n: number): string {
    const isMultipleOfThree = n % 3 === 0;
    const isMultipleOfFive = n % 5 === 0;

    if (isMultipleOfThree && isMultipleOfFive) {
        return "FooBar";
    } else if (isMultipleOfThree) {
        return "Foo";
    } else if (isMultipleOfFive) {
        return "Bar";
    } else {
        return n.toString();
    }
}