// K9. Trạm phát gần nhau: n trạm (có thể trùng vị trí). In bình phương khoảng cách nhỏ nhất giữa hai trạm khác nhau.
// Chia để trị: sắp theo x, chia đôi theo đường thẳng đứng x = midx, giải hai nửa được best.
// Cặp cắt ngang đường chia chỉ cần xét trong dải |x − midx| < d (d = √best), các điểm trong dải sắp theo y,
// mỗi điểm chỉ so với vài điểm ngay trước nó có hiệu y < d. Trộn theo y khi trả về để không phải sắp lại: O(n log n).
#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;   // (x, y)
vector<P> p;
long long best = LLONG_MAX;             // bình phương khoảng cách, tới 8·10^12

long long d2(const P &a, const P &b) {
    long long dx = a.first - b.first, dy = a.second - b.second;
    return dx * dx + dy * dy;
}

bool byY(const P &a, const P &b) { return a.second < b.second; }

// p[l..r) đã sắp theo x; khi trả về p[l..r) được sắp theo y
void solve(int l, int r) {
    if (r - l <= 3) {
        for (int i = l; i < r; i++)
            for (int j = i + 1; j < r; j++) best = min(best, d2(p[i], p[j]));   // @co-so
        sort(p.begin() + l, p.begin() + r, byY);
        return;
    }
    int m = (l + r) / 2;
    long long midx = p[m].first;                                            // @chia
    solve(l, m);
    solve(m, r);
    inplace_merge(p.begin() + l, p.begin() + m, p.begin() + r, byY);        // @tron
    vector<P> strip;
    for (int i = l; i < r; i++) {
        long long dx = p[i].first - midx;
        if (dx * dx >= best) continue;
        for (int j = (int)strip.size() - 1; j >= 0; j--) {
            long long dy = p[i].second - strip[j].second;
            if (dy * dy >= best) break;
            best = min(best, d2(p[i], strip[j]));                           // @dai
        }
        strip.push_back(p[i]);
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TRAMPHAT.INP", "r")) {
        freopen("TRAMPHAT.INP", "r", stdin);
        freopen("TRAMPHAT.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    p.resize(n);
    for (auto &q : p) cin >> q.first >> q.second;
    sort(p.begin(), p.end());
    solve(0, n);
    cout << best << '\n';                                                   // @in
    return 0;
}
