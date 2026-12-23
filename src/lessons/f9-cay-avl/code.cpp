// F9. Cây AVL: cây tìm kiếm nhị phân mà ở mọi nút, chiều cao hai cây con chênh nhau không quá 1.
// Sau khi thêm, đi ngược từ nút mới lên gốc: cập nhật chiều cao, nút nào lệch 2 thì xoay.
// Chiều cao luôn O(log n) nên mỗi thao tác O(log n), kể cả khi khoá được thêm theo thứ tự tăng dần.
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
long long key[MAXN];
int ch[MAXN][2], ht[MAXN], cnt = 0, root = 0;  // ht[0] = 0: cây rỗng cao 0

void pull(int u) { ht[u] = 1 + max(ht[ch[u][0]], ht[ch[u][1]]); }

// xoay: kéo con phía d của u lên làm gốc cây con, u xuống làm con phía còn lại; trả về gốc mới
int rotate(int u, int d) {
    int v = ch[u][d];
    ch[u][d] = ch[v][!d];
    ch[v][!d] = u;
    pull(u), pull(v);
    return v;
}

// cân bằng lại nút u khi hai cây con đã là AVL; trả về gốc mới của cây con
int balance(int u) {
    pull(u);                                                                      // @cao
    int bf = ht[ch[u][0]] - ht[ch[u][1]];
    if (abs(bf) < 2) return u;
    int d = bf > 0 ? 0 : 1;  // phía cao hơn
    int v = ch[u][d];
    // lệch gấp khúc (cháu cao nằm phía trong): xoay con trước để thành lệch thẳng
    if (ht[ch[v][!d]] > ht[ch[v][d]]) ch[u][d] = rotate(v, !d);                   // @xoay-kep
    return rotate(u, d);                                                          // @xoay-don
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("AVL.INP", "r")) {
        freopen("AVL.INP", "r", stdin);
        freopen("AVL.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<int> path;
    while (q--) {
        int t;
        long long x;
        cin >> t >> x;
        path.clear();
        int u = root, d = 0;
        while (u && key[u] != x) path.push_back(u), u = ch[u][x > key[u]], d++;  // @di
        if (t == 1) {
            if (u) continue;  // đã có
            key[++cnt] = x, ht[cnt] = 1;
            u = cnt;                                                              // @gan
            // đi ngược lên: gắn cây con (đã cân bằng) vào cha rồi cân bằng cha
            for (int i = (int)path.size() - 1; i >= 0; i--) {
                int p = path[i];
                ch[p][x > key[p]] = u;
                u = balance(p);
            }
            root = u;
        } else {
            cout << (u ? d : -1) << '\n';                                         // @do-sau
        }
    }
    cout << ht[root] << '\n';                                                     // @in-kq
    // thứ tự trước bằng ngăn xếp
    vector<long long> out;
    vector<int> st;
    if (root) st.push_back(root);
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        out.push_back(key[u]);
        if (ch[u][1]) st.push_back(ch[u][1]);
        if (ch[u][0]) st.push_back(ch[u][0]);
    }
    if (out.empty()) cout << "EMPTY\n";
    else for (size_t i = 0; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
