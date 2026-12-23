// A16. Định lý thặng dư Trung Hoa: gộp dần các phương trình x ≡ r_i (mod m_i)
#include <bits/stdc++.h>
using namespace std;

// Euclid mở rộng (bài A8): trả về g = gcd(a, b) và x, y với a*x + b*y = g
long long extGcd(long long a, long long b, long long& x, long long& y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long long x1, y1;
    long long g = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

// Gộp x ≡ r (mod M) với x ≡ ri (mod mi) thành một phương trình mới. Trả về false nếu vô nghiệm.
bool merge(long long& r, long long& M, long long ri, long long mi) {
    long long p, q;
    long long g = extGcd(M, mi, p, q);                       // @gop-gcd
    long long d = ((ri - r) % mi + mi) % mi;  // cần M*t ≡ ri - r (mod mi)
    if (d % g != 0) return false;                            // @gop-kiem
    long long m2 = mi / g;
    // (M/g) * t ≡ d/g (mod m2), và p là nghịch đảo của M/g theo modulo m2
    long long t = (long long)((__int128)(d / g) * ((p % m2 + m2) % m2) % m2);  // @gop-t
    __int128 x = (__int128)M * t + r;  // M*t có thể tới 10^27: dùng __int128
    M = M / g * mi;                                          // @gop-x
    r = (long long)(x % M);
    return true;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CRT.INP", "r")) {
        freopen("CRT.INP", "r", stdin);
        freopen("CRT.OUT", "w", stdout);
    }
    // @file-io-end
    int T;
    cin >> T;
    while (T--) {
        int k;
        cin >> k;
        long long r = 0, M = 1;  // x ≡ 0 (mod 1): mọi số nguyên
        bool ok = true;
        for (int i = 0; i < k; i++) {                        // @vong
            long long ri, mi;
            cin >> ri >> mi;
            if (ok) ok = merge(r, M, ri, mi);
        }
        cout << (ok ? r : -1) << '\n';                       // @in-kq
    }
    return 0;
}
