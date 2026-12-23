// C8. Sudoku: quay lui, mỗi lần điền ô có ít ứng viên nhất; hàng/cột/khối lưu bằng bitmask
#include <bits/stdc++.h>
using namespace std;

int n, b;                        // n = 4 hoặc 9, khối b × b
int g[9][9];                     // 0 = ô trống
int rowM[9], colM[9], boxM[9];   // bit v bật = số v đã có trong hàng/cột/khối

int boxOf(int r, int c) { return (r / b) * b + c / b; }

void place(int r, int c, int v) {
    g[r][c] = v;
    rowM[r] ^= 1 << v, colM[c] ^= 1 << v, boxM[boxOf(r, c)] ^= 1 << v;  // bật bit v
}
void unplace(int r, int c, int v) {
    g[r][c] = 0;
    rowM[r] ^= 1 << v, colM[c] ^= 1 << v, boxM[boxOf(r, c)] ^= 1 << v;  // tắt lại bit v
}

bool solve() {
    int full = ((1 << (n + 1)) - 1) & ~1;  // các bit 1..n
    int br = -1, bc = -1, best = n + 1, bestMask = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++)
            if (g[r][c] == 0) {
                int m = full & ~(rowM[r] | colM[c] | boxM[boxOf(r, c)]);  // số còn điền được
                int k = __builtin_popcount(m);
                if (k < best) best = k, br = r, bc = c, bestMask = m;        // @chon-o
            }
    if (br < 0) return true;                                              // @xong
    for (int v = 1; v <= n; v++)
        if (bestMask >> v & 1) {
            place(br, bc, v);                                             // @dat
            if (solve()) return true;
            unplace(br, bc, v);                                           // @go
        }
    return false;                                                         // @quay-lui
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SUDOKU.INP", "r")) {
        freopen("SUDOKU.INP", "r", stdin);
        freopen("SUDOKU.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    b = (n == 4) ? 2 : 3;
    bool ok = true;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) {
            int v;
            cin >> v;
            if (v == 0) continue;
            int bit = 1 << v;
            if ((rowM[r] | colM[c] | boxM[boxOf(r, c)]) & bit) ok = false;  // @mau-thuan
            else place(r, c, v);
        }
    if (ok && solve()) {
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) cout << g[r][c] << (c + 1 < n ? ' ' : '\n');  // @in-kq
    } else {
        cout << -1 << '\n';                                               // @khong-co
    }
    return 0;
}
