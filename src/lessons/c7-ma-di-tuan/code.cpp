// C7. Mã đi tuần: quay lui, ưu tiên ô có ít lối đi tiếp nhất (quy tắc Warnsdorff)
#include <bits/stdc++.h>
using namespace std;

// 8 nước đi của quân mã, theo một thứ tự cố định (dùng khi hai ô có cùng số lối ra)
const int DR[8] = {-2, 2, 1, 2, -1, 1, -2, -1};
const int DC[8] = {-1, 1, -2, -1, 2, 2, 1, -2};

int n;
int board[12][12];  // 0 = chưa đi, k = ô được đi ở bước thứ k

bool freeCell(int r, int c) { return r >= 0 && r < n && c >= 0 && c < n && board[r][c] == 0; }

// số lối ra của ô (r, c): số ô trống mà mã đi tới được từ đó
int degree(int r, int c) {
    int cnt = 0;
    for (int d = 0; d < 8; d++)
        if (freeCell(r + DR[d], c + DC[d])) cnt++;
    return cnt;
}

bool go(int r, int c, int step) {
    board[r][c] = step;                                    // @dat
    if (step == n * n) return true;                        // @xong
    vector<array<int, 4>> cand;                            // {số lối ra, hướng, hàng, cột}
    for (int d = 0; d < 8; d++) {
        int nr = r + DR[d], nc = c + DC[d];
        if (freeCell(nr, nc)) cand.push_back({degree(nr, nc), d, nr, nc});  // @ung-vien
    }
    sort(cand.begin(), cand.end());  // Warnsdorff: ít lối ra nhất trước, hòa thì theo hướng
    for (auto& x : cand)
        if (go(x[2], x[3], step + 1)) return true;         // @thu
    board[r][c] = 0;                                       // @quay-lui
    return false;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MADITUAN.INP", "r")) {
        freopen("MADITUAN.INP", "r", stdin);
        freopen("MADITUAN.OUT", "w", stdout);
    }
    // @file-io-end
    int r0, c0;
    cin >> n >> r0 >> c0;
    // mã luôn đổi màu ô sau mỗi nước. n lẻ: màu của ô (1,1) nhiều hơn màu kia một ô,
    // nên hành trình phải bắt đầu ở ô cùng màu (1,1), tức r + c chẵn
    if (n % 2 == 1 && (r0 + c0) % 2 == 1) {
        cout << -1 << '\n';                                // @to-mau
    } else if (go(r0 - 1, c0 - 1, 1)) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cout << board[i][j] << (j + 1 < n ? ' ' : '\n');  // @in-kq
    } else {
        cout << -1 << '\n';                                // @khong-co
    }
    return 0;
}
