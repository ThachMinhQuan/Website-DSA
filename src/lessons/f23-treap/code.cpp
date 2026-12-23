// F23. Bảng xếp hạng: Treap với tách (split) và ghép (merge).
// Treap là cây nhị phân tìm kiếm theo KHOÁ, đồng thời là đống (heap) theo ĐỘ ƯU TIÊN ngẫu nhiên:
// cha luôn có độ ưu tiên lớn hơn con. Độ ưu tiên ngẫu nhiên giữ cây cao O(log n) với xác suất rất lớn.
// Mọi thao tác đều quy về hai phép: tách theo khoá và ghép hai cây (mọi khoá cây trái < cây phải).
#include <bits/stdc++.h>
using namespace std;

mt19937 rng(20240601);
vector<int> key = {0}, L = {0}, R = {0}, sz = {0};   // nút 0 là nút rỗng, cỡ 0
vector<unsigned> pri = {0};

int newNode(int x) {
    key.push_back(x);
    pri.push_back(rng());
    L.push_back(0);
    R.push_back(0);
    sz.push_back(1);
    return (int)key.size() - 1;
}

void upd(int t) { sz[t] = 1 + sz[L[t]] + sz[R[t]]; }

// tách cây t thành a (các khoá < x) và b (các khoá >= x)
void split(int t, int x, int &a, int &b) {
    if (!t) {
        a = b = 0;
        return;
    }
    if (key[t] < x) {
        split(R[t], x, R[t], b);                       // @tach-phai
        a = t;
    } else {
        split(L[t], x, a, L[t]);                       // @tach-trai
        b = t;
    }
    upd(t);
}

// ghép a và b, biết mọi khoá của a nhỏ hơn mọi khoá của b
int merge(int a, int b) {
    if (!a || !b) return a | b;
    if (pri[a] > pri[b]) {
        R[a] = merge(R[a], b);                         // @ghep-a
        upd(a);
        return a;
    }
    L[b] = merge(a, L[b]);                             // @ghep-b
    upd(b);
    return b;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("XEPHANG.INP", "r")) {
        freopen("XEPHANG.INP", "r", stdin);
        freopen("XEPHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    int root = 0;
    while (q--) {
        int t, x;
        cin >> t >> x;
        if (t == 1) {
            int a, b;
            split(root, x, a, b);                      // @chen-tach
            root = merge(merge(a, newNode(x)), b);     // @chen-ghep
        } else if (t == 2) {
            int a, b, m, c;
            split(root, x, a, b);
            split(b, x + 1, m, c);                     // @xoa-tach
            // m chứa mọi khoá bằng x: bỏ gốc của m (một lần xuất hiện) bằng cách ghép hai con
            if (m) m = merge(L[m], R[m]);              // @xoa-bo
            root = merge(a, merge(m, c));              // @xoa-ghep
        } else {
            int k = x, u = root;
            if (k > sz[root]) {
                cout << -1 << '\n';                    // @thieu
                continue;
            }
            while (k != sz[L[u]] + 1) {
                if (k <= sz[L[u]]) {
                    u = L[u];                          // @di-trai
                } else {
                    k -= sz[L[u]] + 1;                 // @di-phai
                    u = R[u];
                }
            }
            cout << key[u] << '\n';                    // @thu-k
        }
    }
    return 0;
}
