// F12. Đường mòn: hỏi điểm thấp nhất trên đoạn [l, r] của mảng không đổi, bằng bảng thưa (sparse table).
// st[j][i] = min của 2^j phần tử bắt đầu tại i. Đoạn bất kỳ được phủ bởi hai khối 2^k chồng lên nhau;
// min không sợ đếm trùng nên trả lời O(1). Dựng bảng O(n log n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DUONGMON.INP", "r")) {
        freopen("DUONGMON.INP", "r", stdin);
        freopen("DUONGMON.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    int LOG = __lg(n) + 1;  // số tầng: 2^(LOG-1) <= n
    vector<vector<int>> st(LOG, vector<int>(n));
    for (int i = 0; i < n; i++) cin >> st[0][i];
    for (int j = 1; j < LOG; j++)
        for (int i = 0; i + (1 << j) <= n; i++)
            st[j][i] = min(st[j - 1][i], st[j - 1][i + (1 << (j - 1))]);  // @xay
    while (q--) {
        int l, r;
        cin >> l >> r;
        l--, r--;
        int k = __lg(r - l + 1);                                         // @lay-k
        cout << min(st[k][l], st[k][r - (1 << k) + 1]) << '\n';          // @hoi
    }
    return 0;
}
