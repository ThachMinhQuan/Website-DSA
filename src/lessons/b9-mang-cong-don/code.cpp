// B9. Mảng cộng dồn hai chiều: tổng mọi hình chữ nhật con trong O(1) mỗi truy vấn
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CONGDON.INP", "r")) {
        freopen("CONGDON.INP", "r", stdin);
        freopen("CONGDON.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, q;
    cin >> n >> m >> q;
    // P[i][j] = tổng các ô (x, y) với 1 ≤ x ≤ i, 1 ≤ y ≤ j; hàng 0 và cột 0 bằng 0
    // tổng tới 500·500·10^9 = 2,5·10^14: cần long long
    vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            long long a;
            cin >> a;
            P[i][j] = a + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];  // @dung
        }
    while (q--) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long s = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];  // @truy-van
        cout << s << '\n';                                     // @in-kq
    }
    return 0;
}
