// E11. Xâu s: (1) xâu con (liên tiếp) đối xứng dài nhất, lấy cái trái nhất;
//            (2) độ dài dãy con (không cần liên tiếp) đối xứng dài nhất.
// Cả hai đều tính trên đoạn s[l..r] từ đoạn ngắn hơn: l giảm dần, r tăng dần.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOIXUNG.INP", "r")) {
        freopen("DOIXUNG.INP", "r", stdin);
        freopen("DOIXUNG.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    int n = s.size();
    // pal[l][r]: s[l..r] đối xứng; f[l][r]: dãy con đối xứng dài nhất trong s[l..r]
    vector<vector<char>> pal(n + 1, vector<char>(n + 1, 0));
    vector<vector<int>> f(n + 1, vector<int>(n + 1, 0));
    int bestLen = 1, bestL = 0;
    for (int l = n - 1; l >= 0; l--) {
        pal[l][l] = 1;
        f[l][l] = 1;                                                          // @mot
        for (int r = l + 1; r < n; r++) {
            // hai đầu bằng nhau và phần giữa (có thể rỗng) đối xứng
            pal[l][r] = s[l] == s[r] && (r - l < 2 || pal[l + 1][r - 1]);       // @xau-con
            // >= : l đang giảm nên đoạn cùng độ dài tìm sau nằm bên trái hơn
            if (pal[l][r] && r - l + 1 >= bestLen) bestLen = r - l + 1, bestL = l;
            // hai đầu bằng nhau: lấy cả hai làm cặp ngoài cùng
            if (s[l] == s[r]) f[l][r] = f[l + 1][r - 1] + 2;                    // @khop
            // khác nhau: ít nhất một đầu không được dùng
            else f[l][r] = max(f[l + 1][r], f[l][r - 1]);                       // @bo
        }
    }
    cout << s.substr(bestL, bestLen) << '\n' << f[0][n - 1] << '\n';           // @in-kq
    return 0;
}
