// I10. Tra cứu: dựng automat hậu tố của s; in số trạng thái (kể cả gốc), số xâu con khác nhau,
// rồi với mỗi truy vấn p in số lần p xuất hiện trong s.
// Mỗi trạng thái là một lớp xâu con có cùng tập vị trí kết thúc (endpos); len = xâu dài nhất của lớp,
// link = trạng thái của hậu tố dài nhất thuộc lớp khác. Thêm từng ký tự: tạo trạng thái mới, nối cạnh
// từ các hậu tố chưa có cạnh, và tách (clone) trạng thái q khi q chứa cả xâu dài hơn len[p] + 1.
// Tối đa 2n trạng thái; số lần xuất hiện = số vị trí kết thúc, cộng dồn theo link từ dài đến ngắn.
#include <bits/stdc++.h>
using namespace std;

vector<int> len_, link_, cnt_;
vector<array<int, 26>> nxt;

int newState(int length, int lnk, int c) {
    len_.push_back(length);
    link_.push_back(lnk);
    cnt_.push_back(c);
    nxt.push_back({});
    nxt.back().fill(-1);
    return len_.size() - 1;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TRACUU.INP", "r")) {
        freopen("TRACUU.INP", "r", stdin);
        freopen("TRACUU.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    newState(0, -1, 0);                                // gốc: xâu rỗng
    int last = 0;
    for (char ch : s) {
        int c = ch - 'a';
        int cur = newState(len_[last] + 1, -1, 1);     // @tao
        int p = last;
        while (p != -1 && nxt[p][c] == -1) {
            nxt[p][c] = cur;                           // @noi
            p = link_[p];
        }
        if (p == -1) {
            link_[cur] = 0;
        } else {
            int q = nxt[p][c];
            if (len_[p] + 1 == len_[q]) {
                link_[cur] = q;                        // @lien-ket
            } else {
                int clone = newState(len_[p] + 1, link_[q], 0);   // @tach
                nxt[clone] = nxt[q];
                while (p != -1 && nxt[p][c] == q) {
                    nxt[p][c] = clone;
                    p = link_[p];
                }
                link_[q] = link_[cur] = clone;
            }
        }
        last = cur;
    }
    int m = len_.size();
    // sắp trạng thái theo len giảm dần (đếm phân phối), cộng số lần kết thúc lên link
    int n = s.size();
    vector<int> bucket(n + 1, 0), order(m);
    for (int v = 0; v < m; v++) bucket[len_[v]]++;
    for (int i = 1; i <= n; i++) bucket[i] += bucket[i - 1];
    for (int v = m - 1; v >= 0; v--) order[--bucket[len_[v]]] = v;
    long long distinct = 0;                            // tới n(n+1)/2: vượt int
    for (int i = m - 1; i > 0; i--) {
        int v = order[i];
        cnt_[link_[v]] += cnt_[v];                     // @dem
        distinct += len_[v] - len_[link_[v]];
    }
    cout << m << '\n' << distinct << '\n';
    int q;
    cin >> q;
    while (q--) {
        string p;
        cin >> p;
        int v = 0;
        for (char ch : p) {
            v = nxt[v][ch - 'a'];                      // @tra
            if (v == -1) break;
        }
        cout << (v == -1 ? 0 : cnt_[v]) << '\n';      // @in
    }
    return 0;
}
