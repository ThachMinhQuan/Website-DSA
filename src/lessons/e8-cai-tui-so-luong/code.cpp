// E8. Cái túi có số lượng: loại i có c_i món (khối lượng w_i, giá trị v_i).
// Đủ nhiều để lấp đầy túi -> coi như không giới hạn (duyệt xuôi); còn lại tách 1, 2, 4, ... (duyệt ngược).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUISL.INP", "r")) {
        freopen("TUISL.INP", "r", stdin);
        freopen("TUISL.OUT", "w", stdout);
    }
    // @file-io-end
    int n, W;
    cin >> n >> W;
    vector<long long> dp(W + 1, 0);  // dp[j] = giá trị lớn nhất với tổng khối lượng <= j
    for (int i = 0; i < n; i++) {
        long long w, v, c;
        cin >> w >> v >> c;
        if (c * w >= W) {
            // duyệt xuôi: dp[j - w] có thể đã dùng loại này, tức được lấy lại nhiều lần
            for (int j = w; j <= W; j++) dp[j] = max(dp[j], dp[j - w] + v);  // @xuoi
        } else {
            for (long long k = 1; c > 0; k *= 2) {
                long long take = min(k, c);  // gói gồm take món, coi như một món của cái túi 0/1
                c -= take;                                                 // @tach
                long long pw = take * w, pv = take * v;
                // duyệt ngược: dp[j - pw] còn là giá trị cũ, mỗi gói dùng tối đa một lần
                for (long long j = W; j >= pw; j--) dp[j] = max(dp[j], dp[j - pw] + pv);  // @nguoc
            }
        }
    }
    cout << dp[W] << '\n';                                                 // @in-kq
    return 0;
}
