// H19. Phân công: n thợ, n việc, thợ i làm việc j tốn a[i][j]; mỗi thợ một việc, tổng nhỏ nhất.
// Thuật toán Hungary với thế vị u (hàng), v (cột): chi phí rút gọn a[i][j] − u[i] − v[j] luôn ≥ 0,
// ô có rút gọn 0 là "cạnh chặt". Thêm lần lượt từng thợ: mở rộng cây đường luân phiên qua cạnh chặt;
// khi kẹt thì đổi thế vị một lượng delta nhỏ nhất để có thêm cạnh chặt; gặp việc trống thì đảo đường. O(n³).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHANCONG.INP", "r")) {
        freopen("PHANCONG.INP", "r", stdin);
        freopen("PHANCONG.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<vector<long long>> a(n + 1, vector<long long>(n + 1));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) cin >> a[i][j];
    const long long INF = LLONG_MAX / 4;
    vector<long long> u(n + 1, 0), v(n + 1, 0), minv(n + 1);
    vector<int> p(n + 1, 0), way(n + 1, 0);    // p[j]: thợ đang giữ việc j (cột 0 là cột ảo)
    vector<char> used(n + 1);
    for (int i = 1; i <= n; i++) {
        p[0] = i;                                      // @hang
        int j0 = 0;
        fill(minv.begin(), minv.end(), INF);
        fill(used.begin(), used.end(), 0);
        do {
            used[j0] = 1;
            int i0 = p[j0], j1 = 0;
            long long delta = INF;
            for (int j = 1; j <= n; j++) {
                if (used[j]) continue;
                long long cur = a[i0][j] - u[i0] - v[j];
                if (cur < minv[j]) minv[j] = cur, way[j] = j0;   // @xet
                if (minv[j] < delta) delta = minv[j], j1 = j;
            }
            for (int j = 0; j <= n; j++) {
                if (used[j]) u[p[j]] += delta, v[j] -= delta;   // @the
                else minv[j] -= delta;
            }
            j0 = j1;                                   // @mo-rong
        } while (p[j0] != 0);
        do {
            int j1 = way[j0];
            p[j0] = p[j1];                             // @dao
            j0 = j1;
        } while (j0);
    }
    vector<int> job(n + 1);
    for (int j = 1; j <= n; j++) job[p[j]] = j;
    cout << -v[0] << '\n';                             // @in
    for (int i = 1; i <= n; i++) cout << job[i] << (i < n ? ' ' : '\n');
    return 0;
}
