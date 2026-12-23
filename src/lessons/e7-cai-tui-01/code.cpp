// E7. Cái túi 0/1: bảng hai chiều có truy vết, và bản một chiều duyệt ngược
#include <bits/stdc++.h>
using namespace std;

// Bản một chiều: chỉ tính giá trị lớn nhất, bộ nhớ O(W).
long long best1D(int n, int W, const vector<int>& w, const vector<long long>& v) {
    vector<long long> f(W + 1, 0);                                // @1d-khoi-tao
    for (int i = 1; i <= n; i++) {                                // @1d-vat
        for (int j = W; j >= w[i]; j--) {                         // @1d-duyet-nguoc
            f[j] = max(f[j], f[j - w[i]] + v[i]);                 // @1d-cap-nhat
        }
    }
    return f[W];                                                  // @1d-tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUI.INP", "r")) {
        freopen("TUI.INP", "r", stdin);
        freopen("TUI.OUT", "w", stdout);
    }
    // @file-io-end
    int n, W;
    cin >> n >> W;
    vector<int> w(n + 1);
    vector<long long> v(n + 1);              // v[i] <= 10^9, tổng tới 10^11: phải dùng long long
    for (int i = 1; i <= n; i++) cin >> w[i] >> v[i];

    // dp[i][j]: giá trị lớn nhất khi chỉ dùng các vật 1..i và tổng khối lượng không quá j
    vector<vector<long long>> dp(n + 1, vector<long long>(W + 1, 0));   // @khoi-tao
    for (int i = 1; i <= n; i++) {                                       // @vat
        for (int j = 0; j <= W; j++) {                                   // @suc-chua
            dp[i][j] = dp[i - 1][j];                                     // @khong-chon
            if (j >= w[i] && dp[i - 1][j - w[i]] + v[i] > dp[i][j])      // @thu-chon
                dp[i][j] = dp[i - 1][j - w[i]] + v[i];                   // @chon
        }
    }

    // Truy vết từ ô (n, W) ngược lên hàng 0
    vector<int> chosen;
    int j = W;                                                           // @truy-vet
    for (int i = n; i >= 1; i--) {                                       // @truy-vet
        if (dp[i][j] != dp[i - 1][j]) {                                  // @tv-so-sanh
            chosen.push_back(i);                                         // @tv-chon
            j -= w[i];                                                   // @tv-chon
        }
    }
    reverse(chosen.begin(), chosen.end());

    // Dòng 1 in bằng bản một chiều: phải trùng với dp[n][W]
    cout << best1D(n, W, w, v) << '\n';                                  // @in-kq
    cout << chosen.size();                                               // @in-kq
    for (int id : chosen) cout << ' ' << id;
    cout << '\n';
    return 0;
}
