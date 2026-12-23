// E22. Nhảy đá: dp[i] = a[i] + max(dp[i-k..i-1]). Cửa sổ k ô trượt sang phải, giữ max bằng deque đơn điệu.
// Deque chứa chỉ số, dp giảm dần từ đầu tới cuối: đầu deque luôn là max của cửa sổ. Mỗi chỉ số vào/ra một lần: O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NHAYDA.INP", "r")) {
        freopen("NHAYDA.INP", "r", stdin);
        freopen("NHAYDA.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    vector<long long> a(n), dp(n);  // long long: tổng tới 5*10^5 * 10^9
    for (auto &x : a) cin >> x;
    deque<int> dq;
    dp[0] = a[0];
    dq.push_back(0);
    for (int i = 1; i < n; i++) {
        // đầu deque đã ra khỏi cửa sổ [i-k, i-1]
        while (dq.front() < i - k) dq.pop_front();                   // @bo-dau
        dp[i] = a[i] + dp[dq.front()];                                // @tinh
        // ứng viên cũ hơn và không tốt hơn dp[i] sẽ không bao giờ là max nữa
        while (!dq.empty() && dp[dq.back()] <= dp[i]) dq.pop_back();  // @bo-cuoi
        dq.push_back(i);                                              // @them
    }
    cout << dp[n - 1] << '\n';                                        // @in-kq
    return 0;
}
