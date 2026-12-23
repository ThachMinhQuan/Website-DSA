// I9. Hậu tố: in mảng hậu tố của s (vị trí bắt đầu các hậu tố theo thứ tự từ điển), số xâu con khác nhau,
// và mảng LCP (tiền tố chung dài nhất của hai hậu tố liền nhau trong mảng hậu tố).
// Nhân đôi: sau vòng có độ dài k, rank[i] là hạng của k ký tự đầu của hậu tố i. Hạng cho 2k ký tự
// = cặp (rank[i], rank[i + k]): sắp theo cặp rồi đánh hạng lại. O(n log² n).
// Kasai: đi i theo thứ tự trong xâu, LCP giảm tối đa 1 mỗi bước nên tổng O(n).
// Số xâu con khác nhau = n(n + 1)/2 − tổng LCP (mỗi hậu tố góp các tiền tố chưa trùng với hậu tố đứng trước).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HAUTO.INP", "r")) {
        freopen("HAUTO.INP", "r", stdin);
        freopen("HAUTO.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    int n = s.size();
    vector<int> sa(n), rnk(n), tmp(n);
    for (int i = 0; i < n; i++) {
        sa[i] = i;
        rnk[i] = s[i];
    }
    for (int k = 1;; k *= 2) {
        auto key = [&](int i) { return make_pair(rnk[i], i + k < n ? rnk[i + k] : -1); };
        sort(sa.begin(), sa.end(), [&](int a, int b) { return key(a) < key(b); });   // @sap-xep
        tmp[sa[0]] = 0;
        for (int i = 1; i < n; i++) tmp[sa[i]] = tmp[sa[i - 1]] + (key(sa[i]) != key(sa[i - 1]));  // @hang
        rnk = tmp;
        if (rnk[sa[n - 1]] == n - 1) break;            // mọi hạng đã khác nhau
    }
    vector<int> lcp(n, 0);
    long long sum = 0;
    for (int i = 0, h = 0; i < n; i++) {
        if (rnk[i] == 0) {
            h = 0;
            continue;
        }
        int j = sa[rnk[i] - 1];                        // hậu tố đứng ngay trước hậu tố i
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rnk[i]] = h;                               // @lcp
        sum += h;
        if (h > 0) h--;
    }
    long long distinct = 1LL * n * (n + 1) / 2 - sum;  // tới ~1,25·10^9: vượt int
    for (int i = 0; i < n; i++) cout << sa[i] + 1 << (i + 1 < n ? ' ' : '\n');
    cout << distinct << '\n';                          // @in
    for (int i = 1; i < n; i++) cout << lcp[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
