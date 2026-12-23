// A7. ƯCLN bằng thuật toán Euclid, BCNN = a / gcd * b
#include <bits/stdc++.h>
using namespace std;

long long gcdEuclid(long long a, long long b) {
    while (b != 0) {                             // @vong
        long long r = a % b;                     // @du
        a = b;                                   // @doi
        b = r;
    }
    return a;                                    // @tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("UCLN.INP", "r")) {
        freopen("UCLN.INP", "r", stdin);
        freopen("UCLN.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long a, b;
        cin >> a >> b;
        long long g = gcdEuclid(a, b);           // @main-g
        long long l = a / g * b;                 // @bcnn
        cout << g << ' ' << l << '\n';           // BCNN tới 10^18: vừa long long
    }
    return 0;
}
