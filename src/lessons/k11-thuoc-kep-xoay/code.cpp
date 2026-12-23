// K11. Cáp treo: n trụ (có thể trùng). Cần biết bình phương khoảng cách lớn nhất giữa hai trụ.
// Cặp xa nhất luôn là hai đỉnh của bao lồi. Thước kẹp xoay: với mỗi cạnh h[i]h[i+1] của bao (ngược chiều kim đồng hồ),
// đẩy con trỏ j tới đỉnh xa cạnh đó nhất (diện tích tam giác còn tăng thì còn đẩy). h[j] là "điểm đối" của cạnh;
// cặp xa nhất nằm trong các cặp (h[i], h[j]), (h[i+1], h[j]). j chỉ đi một vòng nên phần này O(h).
#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;

long long cross(P o, P a, P b) { return (a.first - o.first) * (b.second - o.second) - (a.second - o.second) * (b.first - o.first); }
long long d2(P a, P b) { return (a.first - b.first) * (a.first - b.first) + (a.second - b.second) * (a.second - b.second); }

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAPTREO.INP", "r")) {
        freopen("CAPTREO.INP", "r", stdin);
        freopen("CAPTREO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<P> p(n);
    for (auto &q : p) cin >> q.first >> q.second;
    sort(p.begin(), p.end());
    p.erase(unique(p.begin(), p.end()), p.end());
    vector<P> h;                                                  // bao lồi bằng chuỗi đơn điệu (K7)
    if (p.size() == 1) h = p;
    else {
        for (int pass = 0; pass < 2; pass++) {
            size_t start = h.size();
            for (auto &q : p) {
                while (h.size() >= start + 2 && cross(h[h.size() - 2], h.back(), q) <= 0) h.pop_back();
                h.push_back(q);
            }
            h.pop_back();
            reverse(p.begin(), p.end());
        }
    }
    int m = h.size();                                             // @bao
    long long best = 0;
    if (m == 2) best = d2(h[0], h[1]);
    else if (m >= 3) {
        int j = 1;
        for (int i = 0; i < m; i++) {
            int ni = (i + 1) % m;
            while (cross(h[i], h[ni], h[(j + 1) % m]) > cross(h[i], h[ni], h[j]))
                j = (j + 1) % m;                                  // @xoay
            best = max({best, d2(h[i], h[j]), d2(h[ni], h[j])}); // @doi
        }
    }
    cout << best << '\n';                                         // @in
    return 0;
}
