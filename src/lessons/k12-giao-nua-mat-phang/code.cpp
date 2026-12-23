// K12. Vùng an toàn: bản đồ là hình vuông |x|, |y| ≤ L. Có n đường thẳng có hướng, mỗi đường cho phép phần bên trái.
// Miền an toàn = giao mọi nửa mặt phẳng và hình vuông. In số cạnh của miền (0 nếu diện tích bằng 0),
// rồi chỉ số đường chứa từng cạnh theo chiều ngược kim đồng hồ, bắt đầu từ chỉ số nhỏ nhất. Bốn cạnh bản đồ có chỉ số
// n+1 (phải), n+2 (trên), n+3 (trái), n+4 (dưới). Nhiều đường cùng chứa một cạnh thì lấy chỉ số nhỏ nhất.
// Thuật toán: sắp theo góc, giữ đường chặt nhất mỗi hướng, duyệt với hàng đợi hai đầu, bỏ đường mà đỉnh cuối không nằm
// hẳn bên trái đường mới. Đỉnh giao lưu dạng (X/D, Y/D) nguyên nên mọi phép so sánh chính xác. O(n log n).
#include <bits/stdc++.h>
using namespace std;

struct HP {
    long long ax, ay, dx, dy;   // đi qua A, hướng d; giữ phần bên trái
    int id;
};
struct Q {
    long long X, Y, D;          // điểm (X/D, Y/D), D > 0
};

long long cr(long long ax, long long ay, long long bx, long long by) { return ax * by - ay * bx; }
int half(const HP &h) { return (h.dy < 0 || (h.dy == 0 && h.dx < 0)) ? 1 : 0; }

bool before(const HP &a, const HP &b) {                       // theo góc; cùng hướng thì đường chặt hơn trước
    if (half(a) != half(b)) return half(a) < half(b);
    long long c = cr(a.dx, a.dy, b.dx, b.dy);
    if (c != 0) return c > 0;
    long long r = cr(b.dx, b.dy, a.ax - b.ax, a.ay - b.ay);    // A_a bên trái đường b: a chặt hơn
    if (r != 0) return r > 0;
    return a.id < b.id;
}

Q inter(const HP &a, const HP &b) {                             // giao điểm hai đường, |X|, |Y| tới 2,4·10^13
    long long den = cr(a.dx, a.dy, b.dx, b.dy);
    long long num = cr(b.ax - a.ax, b.ay - a.ay, b.dx, b.dy);
    Q q{a.ax * den + a.dx * num, a.ay * den + a.dy * num, den};
    if (q.D < 0) q.X = -q.X, q.Y = -q.Y, q.D = -q.D;
    return q;
}

bool inside(const HP &h, const Q &q) {                          // q nằm hẳn bên trái h; tích tới 1,3·10^18
    return cr(h.dx, h.dy, q.X - h.ax * q.D, q.Y - h.ay * q.D) > 0;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("ANTOAN.INP", "r")) {
        freopen("ANTOAN.INP", "r", stdin);
        freopen("ANTOAN.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long L;
    cin >> n >> L;
    vector<HP> h;
    for (int i = 1; i <= n; i++) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        h.push_back({x1, y1, x2 - x1, y2 - y1, i});
    }
    h.push_back({L, -L, 0, 2 * L, n + 1});
    h.push_back({L, L, -2 * L, 0, n + 2});
    h.push_back({-L, L, 0, -2 * L, n + 3});
    h.push_back({-L, -L, 2 * L, 0, n + 4});
    sort(h.begin(), h.end(), before);                           // @sap-xep
    vector<HP> u;                                               // mỗi hướng giữ đường đứng đầu (chặt nhất)
    for (auto &x : h)
        if (u.empty() || half(u.back()) != half(x) || cr(u.back().dx, u.back().dy, x.dx, x.dy) != 0) u.push_back(x);
    vector<HP> dq(u.size());
    int f = 0, b = 0;                                           // hàng đợi hai đầu dq[f..b)
    bool empty = false;
    for (auto &x : u) {
        while (b - f >= 2 && !inside(x, inter(dq[b - 2], dq[b - 1]))) b--;   // @bo-cuoi
        while (b - f >= 2 && !inside(x, inter(dq[f], dq[f + 1]))) f++;       // @bo-dau
        if (b - f >= 1 && cr(dq[b - 1].dx, dq[b - 1].dy, x.dx, x.dy) == 0) { // song song ngược chiều kề nhau: miền rỗng
            empty = true;
            break;
        }
        dq[b++] = x;                                            // @them
    }
    if (!empty) {
        while (b - f >= 3 && !inside(dq[f], inter(dq[b - 2], dq[b - 1]))) b--;   // @don
        while (b - f >= 3 && !inside(dq[b - 1], inter(dq[f], dq[f + 1]))) f++;
    }
    if (empty || b - f < 3) {
        cout << 0 << '\n';                                      // @in
        return 0;
    }
    vector<int> ids;
    for (int i = f; i < b; i++) ids.push_back(dq[i].id);
    rotate(ids.begin(), min_element(ids.begin(), ids.end()), ids.end());
    cout << ids.size() << '\n';
    for (size_t i = 0; i < ids.size(); i++) cout << ids[i] << (i + 1 < ids.size() ? ' ' : '\n');
    return 0;
}
