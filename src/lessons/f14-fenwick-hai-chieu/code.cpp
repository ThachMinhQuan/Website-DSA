// F14. Vườn cây: cộng vào một ô của lưới và hỏi tổng một hình chữ nhật, bằng Fenwick hai chiều.
// bit[i][j] giữ tổng hình chữ nhật hàng (i - lowbit(i), i], cột (j - lowbit(j), j].
// Hai vòng Fenwick lồng nhau: mỗi thao tác O(log n · log m).
#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<vector<long long>> bit;  // tổng tới 10^4 · 10^9 = 10^13: cần long long

void add(int x, int y, long long v) {
    for (int i = x; i <= n; i += i & -i)
        for (int j = y; j <= m; j += j & -j)
            bit[i][j] += v;                       // @cong
}

// tổng hình chữ nhật (1, 1) .. (x, y)
long long prefix(int x, int y) {
    long long s = 0;
    for (int i = x; i > 0; i -= i & -i)
        for (int j = y; j > 0; j -= j & -j)
            s += bit[i][j];                       // @tong
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VUONCAY.INP", "r")) {
        freopen("VUONCAY.INP", "r", stdin);
        freopen("VUONCAY.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> m >> q;
    bit.assign(n + 1, vector<long long>(m + 1, 0));
    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            int x, y;
            long long v;
            cin >> x >> y >> v;
            add(x, y, v);
        } else {
            int x1, y1, x2, y2;
            cin >> x1 >> y1 >> x2 >> y2;
            // bao hàm loại trừ: lớn − trên − trái + góc bị trừ hai lần
            cout << prefix(x2, y2) - prefix(x1 - 1, y2) - prefix(x2, y1 - 1) + prefix(x1 - 1, y1 - 1) << '\n';  // @hoi
        }
    }
    return 0;
}
