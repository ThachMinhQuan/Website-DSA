// G4. Ảnh vệ tinh: đếm đảo và diện tích đảo lớn nhất, nối theo 4 hướng và theo 8 hướng.
// Lưới được bọc thêm một viền nước và trải thành mảng một chiều: ô (i, j) là i·W + j,
// hàng xóm là i ± W, i ± 1 (và các góc i ± W ± 1), không cần kiểm tra tràn biên.
#include <bits/stdc++.h>
using namespace std;

int W, N;
vector<char> land;

// đếm số đảo và diện tích lớn nhất khi chỉ nối qua `dirs` hướng đầu tiên của off
pair<int, int> countIslands(int dirs) {
    const int off[8] = {-W, W, -1, 1, -W - 1, -W + 1, W - 1, W + 1};
    vector<char> seen(N, 0);
    vector<int> q(N);
    int cnt = 0, best = 0;
    for (int s = 0; s < N; s++) {
        if (!land[s] || seen[s]) continue;
        cnt++;                                         // @vung-moi
        seen[s] = 1;
        int head = 0, tail = 0;
        q[tail++] = s;
        while (head < tail) {
            int u = q[head++];                         // @lay
            for (int d = 0; d < dirs; d++) {
                int v = u + off[d];
                if (land[v] && !seen[v]) {
                    seen[v] = 1;                       // @loang
                    q[tail++] = v;
                }
            }
        }
        best = max(best, tail);                        // @dien-tich
    }
    return {cnt, best};
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VETINH.INP", "r")) {
        freopen("VETINH.INP", "r", stdin);
        freopen("VETINH.OUT", "w", stdout);
    }
    // @file-io-end
    int r, c;
    cin >> r >> c;
    W = c + 2;
    N = (r + 2) * W;
    land.assign(N, 0);
    for (int i = 1; i <= r; i++) {
        string row;
        cin >> row;
        for (int j = 1; j <= c; j++) land[i * W + j] = row[j - 1] == '#';
    }
    auto [c4, b4] = countIslands(4);
    auto [c8, b8] = countIslands(8);
    cout << c4 << ' ' << b4 << '\n' << c8 << ' ' << b8 << '\n';   // @in
    return 0;
}
