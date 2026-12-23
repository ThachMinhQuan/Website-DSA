// C6. N quân hậu trên bàn cờ có ô cấm
#include <bits/stdc++.h>
using namespace std;

int n;
vector<string> board;                // board[r][c] == '#' là ô cấm
vector<int> pos;                     // pos[r] = cột đặt hậu ở hàng r
vector<bool> usedCol, usedD1, usedD2;
int cnt = 0;                         // n <= 12 có tối đa 14200 cách, vừa kiểu int
vector<int> firstSol;

// Hai ô cùng đường chéo chính khi r - c bằng nhau (cộng n - 1 để chỉ số không âm),
// cùng đường chéo phụ khi r + c bằng nhau.
void tryRow(int r) {                                                   // @vao
    if (r == n) {                                                      // @du-n-hau
        cnt++;                                                         // @dem
        if (firstSol.empty()) firstSol = pos;                          // @dem
        return;
    }
    for (int c = 0; c < n; c++) {                                      // @thu-cot
        if (board[r][c] == '#') continue;                              // @o-cam
        if (usedCol[c] || usedD1[r - c + n - 1] || usedD2[r + c]) continue;  // @bi-khong-che
        pos[r] = c;                                                    // @dat
        usedCol[c] = true;                                             // @dat
        usedD1[r - c + n - 1] = true;                                  // @dat
        usedD2[r + c] = true;                                          // @dat
        tryRow(r + 1);                                                 // @goi-de-quy
        usedCol[c] = false;                                            // @go-bo
        usedD1[r - c + n - 1] = false;                                 // @go-bo
        usedD2[r + c] = false;                                         // @go-bo
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HAU.INP", "r")) {
        freopen("HAU.INP", "r", stdin);
        freopen("HAU.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    board.resize(n);
    for (auto& row : board) cin >> row;
    pos.assign(n, -1);
    usedCol.assign(n, false);
    usedD1.assign(2 * n - 1, false);
    usedD2.assign(2 * n - 1, false);
    tryRow(0);
    cout << cnt << '\n';                                               // @in-kq
    if (cnt > 0) {
        for (int r = 0; r < n; r++) cout << firstSol[r] + 1 << (r + 1 < n ? ' ' : '\n');
    }
    return 0;
}
