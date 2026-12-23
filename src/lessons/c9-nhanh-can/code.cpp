// C9. Người du lịch (TSP) bằng nhánh cận
// Cận dưới tại một nút: chi phí đã đi + cạnh ra rẻ nhất của thành phố đang đứng
//                      + cạnh ra rẻ nhất của mỗi thành phố chưa thăm (mỗi thành phố còn phải rời đi một lần)
#include <bits/stdc++.h>
using namespace std;

int n;
long long c[15][15], minOut[15];
long long best = LLONG_MAX;
bool used[15];

// đã thăm k thành phố, đang đứng ở u, đã tốn cost; restMin = tổng minOut của các thành phố chưa thăm
void go(int k, int u, long long cost, long long restMin) {
    if (k == n) {
        long long total = cost + c[u][0];                     // @ve-dau
        if (total < best) best = total;                       // @cap-nhat
        return;
    }
    if (cost + minOut[u] + restMin >= best) return;           // @cat
    for (int v = 1; v < n; v++)
        if (!used[v]) {
            used[v] = true;                                   // @di
            go(k + 1, v, cost + c[u][v], restMin - minOut[v]);
            used[v] = false;
        }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TSP.INP", "r")) {
        freopen("TSP.INP", "r", stdin);
        freopen("TSP.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> c[i][j];
    long long restMin = 0;
    for (int i = 0; i < n; i++) {
        minOut[i] = (n == 1) ? 0 : LLONG_MAX;
        for (int j = 0; j < n; j++)
            if (j != i) minOut[i] = min(minOut[i], c[i][j]);
        if (i > 0) restMin += minOut[i];
    }
    used[0] = true;
    go(1, 0, 0, restMin);
    cout << best << '\n';                                     // @in-kq
    return 0;
}
