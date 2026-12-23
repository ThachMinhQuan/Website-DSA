// A9. Lũy thừa nhanh: a^b mod m bằng cách xét từng bit của b
#include <bits/stdc++.h>
using namespace std;

long long power(long long a, long long b, long long m) {
    long long res = 1 % m;                       // @khoi-tao
    a %= m;                                      // @rut-gon
    while (b > 0) {                              // @vong
        if (b & 1)                               // @bit
            res = res * a % m;                   // @nhan
        a = a * a % m;                           // @binh-phuong
        b >>= 1;                                 // @dich
    }
    return res;                                  // @tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LUYTHUA.INP", "r")) {
        freopen("LUYTHUA.INP", "r", stdin);
        freopen("LUYTHUA.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long a, b, m;                       // m <= 10^9 nên tích hai số < m vừa long long
        cin >> a >> b >> m;
        cout << power(a, b, m) << '\n';
    }
    return 0;
}
