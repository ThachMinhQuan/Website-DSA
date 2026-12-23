// I6. Gương: tìm đoạn con đối xứng dài nhất (lấy đoạn bắt đầu sớm nhất) và đếm mọi đoạn con đối xứng.
// Chèn '#' giữa các ký tự: t = #s0#s1#…#, mọi đoạn đối xứng của s thành đoạn đối xứng độ dài lẻ của t.
// p[i] = bán kính lớn nhất quanh tâm i trong t; đó cũng là độ dài đoạn đối xứng tương ứng trong s.
// Hộp [l, r]: đoạn đối xứng có r lớn nhất. Tâm i trong hộp có ảnh gương j = l + r − i, nên
// p[i] ≥ min(p[j], r − i); chỉ so thêm khi vượt r. Tổng O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GUONG.INP", "r")) {
        freopen("GUONG.INP", "r", stdin);
        freopen("GUONG.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    string t = "#";
    for (char c : s) { t += c; t += '#'; }
    int m = t.size();
    vector<int> p(m, 0);
    int l = 0, r = -1;              // hộp [l, r], lúc đầu rỗng
    long long cnt = 0;              // tới n(n + 1)/2 ≈ 5·10^9: vượt int
    int best = 0, bestStart = 0;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= r) k = min(p[l + r - i], r - i);                                   // @guong
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;  // @mo-rong
        p[i] = k;
        if (i + k > r) {
            l = i - k;                                                              // @hop
            r = i + k;
        }
        cnt += (k + 1) / 2;         // số đoạn đối xứng của s có tâm ở đây
        if (k > best) {
            best = k;
            bestStart = (i - k) / 2;
        }
    }
    cout << best << ' ' << bestStart + 1 << '\n';
    cout << cnt << '\n';                                                            // @in
    return 0;
}
