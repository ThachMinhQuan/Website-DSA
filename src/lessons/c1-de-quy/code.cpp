// C1. Đệ quy: n! mod 10^9+7, Fibonacci có nhớ, và số lời gọi nếu tính Fibonacci đệ quy thường
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long fact(int n) {
    if (n == 0) return 1;                                  // @gt-co-so
    return n * fact(n - 1) % MOD;                          // @gt-goi
}

long long memo[80];
bool known[80];

long long fib(int n) {
    if (n <= 1) return n;                                  // @fib-co-so
    if (known[n]) return memo[n];                          // @fib-nho
    known[n] = true;
    return memo[n] = fib(n - 1) + fib(n - 2);              // @fib-goi
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DEQUY.INP", "r")) {
        freopen("DEQUY.INP", "r", stdin);
        freopen("DEQUY.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    // F(71) ≈ 3,1·10^14 nên 2·F(n + 1) − 1 vẫn vừa long long
    cout << fact(n) << '\n' << fib(n) << '\n' << 2 * fib(n + 1) - 1 << '\n';  // @in-kq
    return 0;
}
