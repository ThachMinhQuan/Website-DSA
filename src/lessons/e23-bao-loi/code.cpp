// E23. Chia n gói thành các chuyến liên tiếp, chuyến có tổng S tốn S^2 + C.
// dp[i] = min_{j<i} dp[j] + (P[i] - P[j])^2 + C = P[i]^2 + C + min_j ( -2P[j] * P[i] + dp[j] + P[j]^2 ).
// Mỗi j là một đường thẳng y = m*x + b với m = -2P[j], b = dp[j] + P[j]^2; cần min các đường tại x = P[i].
// Hệ số góc giảm dần, x tăng dần (a_i >= 1): giữ bao dưới trong deque, mỗi đường vào/ra một lần, O(n).
#include <bits/stdc++.h>
using namespace std;

struct Line {
    long long m, b;
    long long at(long long x) const { return m * x + b; }
};

// l2 thừa nếu giao điểm l1, l3 nằm bên trái (hoặc trùng) giao điểm l1, l2.
// Tích chéo tới cỡ 10^22: dùng __int128 để không tràn.
bool useless(const Line &l1, const Line &l2, const Line &l3) {
    return (__int128)(l3.b - l1.b) * (l1.m - l2.m) <= (__int128)(l2.b - l1.b) * (l1.m - l3.m);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHUYENHANG.INP", "r")) {
        freopen("CHUYENHANG.INP", "r", stdin);
        freopen("CHUYENHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long C;
    cin >> n >> C;
    vector<long long> P(n + 1, 0), dp(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long a;
        cin >> a;
        P[i] = P[i - 1] + a;
    }
    deque<Line> hull;
    hull.push_back({0, 0});  // j = 0: m = 0, b = dp[0] + 0 = 0
    for (int i = 1; i <= n; i++) {
        long long x = P[i];
        // x chỉ tăng: đường ở đầu đã bị đường kế tiếp vượt thì bỏ hẳn
        while (hull.size() >= 2 && hull[1].at(x) <= hull[0].at(x)) hull.pop_front();          // @bo-dau
        dp[i] = hull[0].at(x) + x * x + C;                                                    // @tinh
        Line add = {-2 * P[i], dp[i] + P[i] * P[i]};
        // đường mới có hệ số góc nhỏ nhất: bỏ các đường ở cuối không còn nằm trên bao dưới
        while (hull.size() >= 2 && useless(hull[hull.size() - 2], hull.back(), add)) hull.pop_back();  // @bo-cuoi
        hull.push_back(add);                                                                  // @them
    }
    cout << dp[n] << '\n';                                                                    // @in-kq
    return 0;
}
