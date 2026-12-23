// K7. Hàng rào: n cọc (có thể trùng, thẳng hàng). Căng dây bao quanh mọi cọc: in số đỉnh của bao lồi
// (không tính điểm nằm giữa cạnh), các đỉnh theo chiều ngược kim đồng hồ bắt đầu từ điểm có x nhỏ nhất (y nhỏ nhất nếu hoà),
// rồi diện tích (dạng x hoặc x.5). Chuỗi đơn điệu (Andrew): sắp theo (x, y), dựng nửa dưới rồi nửa trên bằng ngăn xếp,
// bỏ đỉnh cuối khi ba điểm cuối không rẽ trái. O(n log n).
#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;

long long cross(P o, P a, P b) {   // (a − o) × (b − o), tới 8·10^12: long long
    return (a.first - o.first) * (b.second - o.second) - (a.second - o.second) * (b.first - o.first);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HANGRAO.INP", "r")) {
        freopen("HANGRAO.INP", "r", stdin);
        freopen("HANGRAO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<P> p(n);
    for (auto &q : p) cin >> q.first >> q.second;
    sort(p.begin(), p.end());                                     // @sap-xep
    p.erase(unique(p.begin(), p.end()), p.end());
    vector<P> h;
    if (p.size() == 1) h = p;
    else {
        for (int pass = 0; pass < 2; pass++) {                    // lượt 0: nửa dưới, lượt 1: nửa trên
            size_t start = h.size();
            for (auto &q : p) {
                while (h.size() >= start + 2 && cross(h[h.size() - 2], h.back(), q) <= 0)
                    h.pop_back();                                 // @bo
                h.push_back(q);                                   // @them
            }
            h.pop_back();                                         // @noi
            reverse(p.begin(), p.end());
        }
    }
    long long s2 = 0;
    for (size_t i = 0; i < h.size(); i++) {
        P a = h[i], b = h[(i + 1) % h.size()];
        s2 += a.first * b.second - b.first * a.second;
    }
    cout << h.size() << '\n';                                     // @in
    for (auto &q : h) cout << q.first << ' ' << q.second << '\n';
    cout << s2 / 2 << (s2 % 2 ? ".5" : "") << '\n';
    return 0;
}
