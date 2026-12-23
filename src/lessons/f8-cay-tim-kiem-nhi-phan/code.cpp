// F8. Cây tìm kiếm nhị phân (BST): mọi khoá cây con trái < khoá nút < mọi khoá cây con phải.
// Tìm, thêm, xoá đều đi một đường từ gốc xuống: O(chiều cao). Xoá nút có hai con: chép khoá của
// nút kế tiếp (nhỏ nhất cây con phải) lên rồi xoá nút kế tiếp, nút này có nhiều nhất một con.
// ch[u][0] là con trái, ch[u][1] là con phải. Nút 0 là nút giả có khoá -vô cùng, gốc thật là ch[0][1]:
// nhờ vậy gốc cũng có "cha" và không phải xét riêng.
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 50005;
long long key[MAXN];
int ch[MAXN][2], cnt = 0;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BST.INP", "r")) {
        freopen("BST.INP", "r", stdin);
        freopen("BST.OUT", "w", stdout);
    }
    // @file-io-end
    key[0] = LLONG_MIN;
    int q;
    cin >> q;
    while (q--) {
        int t;
        long long x;
        cin >> t >> x;
        // tìm x từ gốc: u là nút chứa x (0 nếu không có), p là nút cuối cùng đi qua, d là độ sâu
        int p = 0, u = ch[0][1], d = 0;
        while (u && key[u] != x) p = u, u = ch[u][x > key[u]], d++;                // @di
        if (t == 1) {
            if (u) continue;  // đã có
            key[++cnt] = x;
            ch[p][x > key[p]] = cnt;                                                // @them
        } else if (t == 2) {
            if (!u) continue;  // không có
            if (ch[u][0] && ch[u][1]) {
                int sp = u, s = ch[u][1];
                while (ch[s][0]) sp = s, s = ch[s][0];                              // @tim-ke
                key[u] = key[s], u = s, p = sp;                                     // @thay
            }
            // u có nhiều nhất một con: nối thẳng con đó (hoặc 0) vào chỗ của u
            ch[p][ch[p][1] == u] = ch[u][0] ? ch[u][0] : ch[u][1];                  // @xoa
        } else {
            cout << (u ? d : -1) << '\n';                                           // @do-sau
        }
    }
    // in thứ tự trước bằng ngăn xếp
    vector<long long> out;
    vector<int> st;
    if (ch[0][1]) st.push_back(ch[0][1]);
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        out.push_back(key[u]);
        if (ch[u][1]) st.push_back(ch[u][1]);
        if (ch[u][0]) st.push_back(ch[u][0]);
    }
    if (out.empty()) cout << "EMPTY\n";                                             // @in-kq
    else for (size_t i = 0; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
