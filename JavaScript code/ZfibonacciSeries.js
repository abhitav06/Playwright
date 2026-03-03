function Fibo(N1, N2) {

    let sum = 0;

    for (let i = 0; i < 10; i++) {

        sum = N1 + N2;
        console.info(sum);
        N1 = N2;
        N2 = sum;
    }
}
Fibo(0, 1);