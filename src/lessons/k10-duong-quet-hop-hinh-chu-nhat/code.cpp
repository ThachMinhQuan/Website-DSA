// K10. Phủ bạt: n tấm bạt hình chữ nhật cạnh song song trục, có thể chồng nhau. Tính diện tích phần sân được phủ.
// Đường quét thẳng đứng chạy từ trái sang phải. Mỗi cạnh trái là sự kiện +1, cạnh phải là −1 trên đoạn [y1, y2).
// Giữa hai sự kiện liên tiếp, phần bị phủ = (độ dài phủ trên đường quét) × (khoảng cách x).
// Độ dài phủ lấy từ cây phân đoạn trên các y đã nén: cnt = số tấm phủ trọn nút, len = độ dài bị phủ trong nút.
#include <bits/stdc++.h>
using namespace std;

vector<long long> ys;
vector<int> cnt;
vector<long long> len;

void update(int node, int l, int r, int ql, int qr, int v) {   // nút giữ đoạn [ys[l], ys[r])
    if (qr <= l || r <= ql) return;
    if (ql <= l && r <= qr) cnt[node] += v;
    else {
        int m = (l + r) / 2;
        update(2 * node, l, m, ql, qr, v);
        update(2 * node + 1, m, r, ql, qr, v);
    }
    if (cnt[node] > 0) len[node] = ys[r] - ys[l];                // phủ trọn
    else if (r - l == 1) len[node] = 0;
    else len[node] = len[2 * node] + len[2 * node + 1];
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHUBAT.INP", "r")) {
        freopen("PHUBAT.INP", "r", stdin);
        freopen("PHUBAT.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<array<long long, 4>> ev;                              // (x, loại, y1, y2)
    for (int i = 0; i < n; i++) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        ev.push_back({x1, 1, y1, y2});                           // @su-kien
        ev.push_back({x2, -1, y1, y2});
        ys.push_back(y1), ys.push_back(y2);
    }
    sort(ev.begin(), ev.end());
    sort(ys.begin(), ys.end());
    ys.erase(unique(ys.begin(), ys.end()), ys.end());
    int m = ys.size();
    cnt.assign(4 * m, 0), len.assign(4 * m, 0);
    long long area = 0, prevX = ev[0][0];                        // diện tích tới 10^18: long long
    for (auto &e : ev) {
        area += len[1] * (e[0] - prevX);                         // @quet
        prevX = e[0];
        int a = lower_bound(ys.begin(), ys.end(), e[2]) - ys.begin();
        int b = lower_bound(ys.begin(), ys.end(), e[3]) - ys.begin();
        update(1, 0, m - 1, a, b, (int)e[1]);                    // @cap-nhat
    }
    cout << area << '\n';                                        // @in
    return 0;
}
