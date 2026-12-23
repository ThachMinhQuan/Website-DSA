// A18. Phân tích số tới 10^18: Miller-Rabin kiểm tra nguyên tố, Pollard rho tìm một ước
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long ull;

ull mulmod(ull a, ull b, ull m) { return (unsigned __int128)a * b % m; }  // tích tới 10^36
ull powmod(ull a, ull e, ull m) {
    ull r = 1;
    for (a %= m; e; e >>= 1, a = mulmod(a, a, m))
        if (e & 1) r = mulmod(r, a, m);
    return r;
}

const ull BASES[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};  // đủ cho mọi n < 3,3·10^24

bool isPrime(ull n) {
    if (n < 2) return false;
    for (ull p : BASES)
        if (n % p == 0) return n == p;                       // @mr-nho
    ull d = n - 1;
    int s = 0;
    while (d % 2 == 0) { d /= 2; s++; }                      // @mr-tach
    for (ull a : BASES) {                                    // @mr-co-so
        ull x = powmod(a, d, n);                             // @mr-mu
        if (x == 1 || x == n - 1) continue;                  // @mr-qua
        bool ok = false;
        for (int r = 1; r < s && !ok; r++) {
            x = mulmod(x, x, n);                             // @mr-binh-phuong
            ok = (x == n - 1);
        }
        if (!ok) return false;                               // @mr-hop-so
    }
    return true;                                             // @mr-nguyen-to
}

// Trả về một ước thật sự của hợp số lẻ n (Floyd: rùa đi 1 bước, thỏ đi 2 bước)
ull rho(ull n) {
    if (n % 2 == 0) return 2;
    for (ull c = 1;; c++) {                                  // @rho-chon
        auto f = [&](ull v) { return (mulmod(v, v, n) + c) % n; };
        ull x = 2, y = 2, d = 1;
        while (d == 1) {
            x = f(x), y = f(f(y));                           // @rho-buoc
            d = gcd(x > y ? x - y : y - x, n);               // @rho-gcd
        }
        if (d != n) return d;                                // @rho-tim-thay
    }
}

void factor(ull n, vector<ull>& out) {
    if (n == 1) return;
    if (isPrime(n)) { out.push_back(n); return; }            // @pt-nt
    ull d = rho(n);
    factor(d, out);                                          // @pt-chia
    factor(n / d, out);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHANTICHLON.INP", "r")) {
        freopen("PHANTICHLON.INP", "r", stdin);
        freopen("PHANTICHLON.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        ull n;
        cin >> n;
        if (n == 1) { cout << "1\n"; continue; }
        vector<ull> f;
        factor(n, f);
        sort(f.begin(), f.end());
        for (size_t i = 0; i < f.size();) {                  // @in-kq
            size_t j = i;
            while (j < f.size() && f[j] == f[i]) j++;
            if (i) cout << " * ";
            cout << f[i];
            if (j - i > 1) cout << '^' << j - i;
            i = j;
        }
        cout << '\n';
    }
    return 0;
}
