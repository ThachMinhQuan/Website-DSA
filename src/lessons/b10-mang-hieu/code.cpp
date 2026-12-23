// B10. Mảng hiệu hai chiều: k lần cộng v vào một hình chữ nhật, rồi in cả lưới
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MANGHIEU.INP", "r")) {
        freopen("MANGHIEU.INP", "r", stdin);
        freopen("MANGHIEU.OUT", "w", stdout);
    }
    // @file-io-end
    int n, m, k;
    cin >> n >> m >> k;
    // D có thêm hàng n + 1, cột m + 1 để ghi dấu trừ ở mép; hàng 0, cột 0 bằng 0
    // giá trị tới 10^5 · 10^9 = 10^14: cần long long
    vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));
    while (k--) {
        int r1, c1, r2, c2;
        long long v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        D[r1][c1] += v;                                    // @danh-dau
        D[r1][c2 + 1] -= v;
        D[r2 + 1][c1] -= v;
        D[r2 + 1][c2 + 1] += v;
    }
    // cộng dồn hai chiều ngay trên D: D[i][j] trở thành giá trị thật của ô (i, j)
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            D[i][j] += D[i - 1][j] + D[i][j - 1] - D[i - 1][j - 1];  // @cong-don
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) cout << D[i][j] << (j == m ? '\n' : ' ');  // @in-kq
    }
    return 0;
}
