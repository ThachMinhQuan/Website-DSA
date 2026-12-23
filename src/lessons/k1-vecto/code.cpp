// K1. Trạm quan sát: với mỗi bộ ba điểm A, B, C, đặt u = AB, v = AC.
// In tích vô hướng u·v, tích có hướng u×v và loại góc BAC (NHON / VUONG / TU theo dấu u·v).
// Toạ độ tới 10^9: hiệu tới 2·10^9, mỗi tích tới 4·10^18, tổng tới 8·10^18 < 9,2·10^18: vừa long long.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("QUANSAT.INP", "r")) {
        freopen("QUANSAT.INP", "r", stdin);
        freopen("QUANSAT.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long xa, ya, xb, yb, xc, yc;
        cin >> xa >> ya >> xb >> yb >> xc >> yc;
        long long ux = xb - xa, uy = yb - ya;                      // @vec
        long long vx = xc - xa, vy = yc - ya;
        long long dot = ux * vx + uy * vy;                         // @dot
        long long cross = ux * vy - uy * vx;                       // @cross
        string loai = dot > 0 ? "NHON" : (dot == 0 ? "VUONG" : "TU");  // @goc
        cout << dot << ' ' << cross << ' ' << loai << '\n';        // @in
    }
    return 0;
}
