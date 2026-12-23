// I5. Lặp lại: z[i] = độ dài tiền tố chung dài nhất của s và s[i..]. In mảng z (quy ước z[0] = n)
// và tổng z[1] + … + z[n−1] = tổng số lần các tiền tố của s xuất hiện lại ở vị trí khác 0.
// Hộp [l, r): đoạn s[l..r−1] trùng tiền tố s[0..r−l−1], với r lớn nhất đã biết. Với i trong hộp,
// s[i..r−1] trùng s[i−l..r−l−1] nên z[i] ≥ min(r − i, z[i − l]); chỉ so thêm khi đi qua r. Tổng O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LAPLAI.INP", "r")) {
        freopen("LAPLAI.INP", "r", stdin);
        freopen("LAPLAI.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    int n = s.size();
    vector<int> z(n, 0);
    z[0] = n;
    int l = 0, r = 0;            // hộp [l, r), lúc đầu rỗng
    long long total = 0;         // tới n(n − 1)/2 ≈ 2·10^10: vượt int
    for (int i = 1; i < n; i++) {
        if (i < r) z[i] = min(r - i, z[i - l]);                    // @dung-lai
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;     // @mo-rong
        if (i + z[i] > r) {
            l = i;                                                 // @hop
            r = i + z[i];
        }
        total += z[i];
    }
    for (int i = 0; i < n; i++) cout << z[i] << (i + 1 < n ? ' ' : '\n');
    cout << total << '\n';                                         // @in
    return 0;
}
