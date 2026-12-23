// I1. Sổ tay: một dòng chữ thường và dấu cách (có thể thừa dấu cách ở đầu, cuối, giữa).
// Đếm số từ, số từ đối xứng, và chữ cái xuất hiện nhiều nhất (bằng nhau thì lấy chữ nhỏ hơn).
// Duyệt một lượt: bỏ dấu cách, gặp chữ thì đi hết từ [i, j), vừa đi vừa đếm tần suất;
// kiểm tra đối xứng bằng hai con trỏ l, r tiến vào giữa. O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SOTAY.INP", "r")) {
        freopen("SOTAY.INP", "r", stdin);
        freopen("SOTAY.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    int n = s.size();
    int cnt[26] = {0};
    int words = 0, pal = 0;
    int i = 0;
    while (i < n) {
        if (s[i] == ' ') {
            i++;
            continue;
        }
        int j = i;
        while (j < n && s[j] != ' ') {
            cnt[s[j] - 'a']++;                         // @dem
            j++;
        }
        words++;                                       // @tach
        int l = i, r = j - 1;
        bool ok = true;
        while (l < r) {
            if (s[l] != s[r]) {                        // @doi-xung
                ok = false;
                break;
            }
            l++, r--;
        }
        if (ok) pal++;
        i = j;
    }
    int best = 0;
    for (int c = 1; c < 26; c++)
        if (cnt[c] > cnt[best]) best = c;              // @tan-suat
    cout << words << '\n' << pal << '\n';              // @in
    cout << char('a' + best) << ' ' << cnt[best] << '\n';
    return 0;
}
