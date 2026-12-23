// F19. Từ điển gợi ý: thêm từ, đếm số từ có một tiền tố cho trước, đếm số lần một từ đã được thêm.
// Trie: mỗi nút là một tiền tố, cạnh mang một chữ cái. pass[u] = số từ đi qua nút u (có tiền tố đó),
// endc[u] = số từ kết thúc đúng tại u. Mọi thao tác O(độ dài từ).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GOIY.INP", "r")) {
        freopen("GOIY.INP", "r", stdin);
        freopen("GOIY.OUT", "w", stdout);
    }
    // @file-io-end
    vector<array<int, 26>> nxt(1);   // nút 0 là gốc (tiền tố rỗng); 0 trong nxt nghĩa là chưa có cạnh
    vector<int> pass(1, 0), endc(1, 0);
    int q;
    cin >> q;
    while (q--) {
        int t;
        string s;
        cin >> t >> s;
        int u = 0;
        if (t == 1) {
            for (char ch : s) {
                int c = ch - 'a';
                if (!nxt[u][c]) {
                    nxt[u][c] = (int)nxt.size();                  // @tao
                    nxt.push_back({});
                    pass.push_back(0);
                    endc.push_back(0);
                }
                u = nxt[u][c];
                pass[u]++;                                        // @qua
            }
            endc[u]++;                                            // @ket-thuc
        } else {
            for (char ch : s) {
                u = nxt[u][ch - 'a'];                             // @di
                if (!u) break;  // không có cạnh: không từ nào có tiền tố này
            }
            if (t == 2) cout << (u ? pass[u] : 0) << '\n';        // @tien-to
            else cout << (u ? endc[u] : 0) << '\n';               // @dung-tu
        }
    }
    return 0;
}
