// D3. Đổi tiền: tham lam "lấy đồng lớn nhất trước" so với quy hoạch động (luôn đúng)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOITIEN.INP", "r")) {
        freopen("DOITIEN.INP", "r", stdin);
        freopen("DOITIEN.OUT", "w", stdout);
    }
    // @file-io-end
    int k, S;
    cin >> k >> S;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    sort(coins.rbegin(), coins.rend());  // mệnh giá giảm dần

    // 1) Tham lam: lấy càng nhiều đồng lớn nhất càng tốt, rồi tới đồng nhỏ hơn
    int rest = S, greedy = 0;
    for (int c : coins) {
        greedy += rest / c;
        rest %= c;                                             // @tham-lam
    }
    if (rest != 0) greedy = -1;  // còn dư mà không đồng nào vừa: tham lam bế tắc

    // 2) Quy hoạch động: dp[v] = số đồng ít nhất để được đúng v
    const int INF = INT_MAX / 2;
    vector<int> dp(S + 1, INF);
    dp[0] = 0;
    for (int v = 1; v <= S; v++)
        for (int c : coins)
            if (c <= v && dp[v - c] + 1 < dp[v]) dp[v] = dp[v - c] + 1;  // @qhd
    cout << greedy << '\n' << (dp[S] >= INF ? -1 : dp[S]) << '\n';     // @in-kq
    return 0;
}
