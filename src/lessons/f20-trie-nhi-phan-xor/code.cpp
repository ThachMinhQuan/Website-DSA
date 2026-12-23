// F20. Mã khoá: thêm số vào kho, hỏi x XOR y lớn nhất với y trong kho, bằng Trie nhị phân.
// Mỗi số là một đường 30 cạnh từ gốc, đi từ bit cao xuống bit thấp. Muốn XOR lớn, ở mỗi bit ưu tiên
// đi nhánh có bit NGƯỢC với bit của x (bit đó của XOR bằng 1); bit cao quan trọng hơn mọi bit thấp cộng lại.
#include <bits/stdc++.h>
using namespace std;

const int B = 30;  // các số < 2^30

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MAKHOA.INP", "r")) {
        freopen("MAKHOA.INP", "r", stdin);
        freopen("MAKHOA.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<array<int, 2>> nxt(1, {0, 0});  // nút 0 là gốc; 0 nghĩa là chưa có con
    bool empty = true;
    while (q--) {
        int t, x;
        cin >> t >> x;
        int u = 0;
        if (t == 1) {
            empty = false;
            for (int i = B - 1; i >= 0; i--) {
                int b = x >> i & 1;
                if (!nxt[u][b]) {
                    nxt[u][b] = (int)nxt.size();        // @tao
                    nxt.push_back({0, 0});
                }
                u = nxt[u][b];                          // @xuong
            }
        } else {
            if (empty) {
                cout << -1 << '\n';                     // @rong
                continue;
            }
            int res = 0;
            for (int i = B - 1; i >= 0; i--) {
                int b = x >> i & 1;
                if (nxt[u][b ^ 1]) {
                    res |= 1 << i;                      // @nguoc
                    u = nxt[u][b ^ 1];
                } else {
                    u = nxt[u][b];                      // @cung
                }
            }
            cout << res << '\n';                        // @hoi
        }
    }
    return 0;
}
