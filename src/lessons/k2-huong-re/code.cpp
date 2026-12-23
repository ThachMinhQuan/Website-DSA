// K2. Lộ trình: xe đi lần lượt qua P1, P2, ..., Pn. Tại mỗi đỉnh P2..P(n−1) xe rẽ trái (T), rẽ phải (P),
// đi thẳng (S) hay quay đầu (Q)? In số lần rẽ trái, số lần rẽ phải, rồi xâu hướng.
// u = P(i−1)→P(i), v = P(i)→P(i+1). Dấu u×v: dương trái, âm phải. Bằng 0 thì thẳng hàng: u·v > 0 đi thẳng, < 0 quay đầu.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LOTRINH.INP", "r")) {
        freopen("LOTRINH.INP", "r", stdin);
        freopen("LOTRINH.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    string s;
    int trai = 0, phai = 0;
    for (int i = 1; i + 1 < n; i++) {
        long long ux = x[i] - x[i - 1], uy = y[i] - y[i - 1];   // @vec
        long long vx = x[i + 1] - x[i], vy = y[i + 1] - y[i];
        long long c = ux * vy - uy * vx;                        // @cross
        if (c > 0) {
            s += 'T';                                           // @huong
            trai++;
        } else if (c < 0) {
            s += 'P';
            phai++;
        } else if (ux * vx + uy * vy > 0) {
            s += 'S';                                           // @thang
        } else {
            s += 'Q';
        }
    }
    cout << trai << ' ' << phai << '\n' << s << '\n';           // @in
    return 0;
}
