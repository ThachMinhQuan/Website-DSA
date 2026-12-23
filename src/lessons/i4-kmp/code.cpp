// I4. Khẩu hiệu: in hàm tiền tố của mẫu P, rồi đếm và liệt kê mọi vị trí P xuất hiện trong T.
// π[i] = độ dài tiền tố thật dài nhất của P[0..i] đồng thời là hậu tố của nó.
// Khi so khớp, T không bao giờ lùi: gặp ký tự lệch, mẫu nhảy sang phải sao cho
// phần đã khớp vẫn khớp (j = π[j − 1]). Tổng O(n + m).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KHAUHIEU.INP", "r")) {
        freopen("KHAUHIEU.INP", "r", stdin);
        freopen("KHAUHIEU.OUT", "w", stdout);
    }
    // @file-io-end
    string t, p;
    cin >> t >> p;
    int n = t.size(), m = p.size();

    // Bước 1: hàm tiền tố của P
    vector<int> pi(m, 0);
    for (int i = 1; i < m; i++) {
        int k = pi[i - 1];
        while (k > 0 && p[i] != p[k]) k = pi[k - 1];   // @pi-lui
        if (p[i] == p[k]) k++;
        pi[i] = k;                                     // @pi
    }

    // Bước 2: chạy i trên T, j = số ký tự của P đang khớp
    vector<int> pos;
    int j = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && t[i] != p[j]) j = pi[j - 1];   // @lui
        if (t[i] == p[j]) j++;                         // @khop
        if (j == m) {
            pos.push_back(i - m + 2);                  // @tim-thay
            j = pi[j - 1];
        }
    }

    for (int i = 0; i < m; i++) cout << pi[i] << (i + 1 < m ? ' ' : '\n');
    cout << pos.size() << '\n';                        // @in
    for (size_t k = 0; k < pos.size(); k++) cout << pos[k] << (k + 1 < pos.size() ? ' ' : '\n');
    return 0;
}
