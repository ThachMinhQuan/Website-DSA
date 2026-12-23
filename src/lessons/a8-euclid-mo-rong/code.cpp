// A8. Euclid mở rộng: tìm x, y với a*x + b*y = gcd(a, b); dùng để tính nghịch đảo modulo
#include <bits/stdc++.h>
using namespace std;

// Trả về g = gcd(a, b) và gán x, y sao cho a*x + b*y = g.
long long extGcd(long long a, long long b, long long& x, long long& y) {
    if (b == 0) {                                // @dung
        x = 1; y = 0;                            // a*1 + 0*0 = a
        return a;
    }
    long long x1, y1;
    long long g = extGcd(b, a % b, x1, y1);      // @goi
    x = y1;                                      // @gan-x
    y = x1 - (a / b) * y1;                       // @gan-y
    return g;                                    // @tra-ve
}

// Nghịch đảo của a theo modulo m, hoặc -1 nếu không tồn tại.
long long inverse(long long a, long long m) {
    long long x, y;
    long long g = extGcd(a, m, x, y);            // @inv-goi
    if (g != 1) return -1;                       // @inv-kiem
    return (x % m + m) % m;                      // @inv-chuan
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NGHICHDAO.INP", "r")) {
        freopen("NGHICHDAO.INP", "r", stdin);
        freopen("NGHICHDAO.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long a, m;
        cin >> a >> m;
        cout << inverse(a, m) << '\n';
    }
    return 0;
}
