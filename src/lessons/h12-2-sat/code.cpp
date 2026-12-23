// H12. Chọn ca: 2-SAT. Biến i đúng = đội i họp sáng. Yêu cầu "a b" nghĩa là (a hoặc b), số âm là phủ định.
// Mỗi mệnh đề a ∨ b cho hai phép kéo theo ¬a → b và ¬b → a. Tìm thành phần liên thông mạnh (Tarjan, G10):
// nếu x và ¬x cùng thành phần thì vô nghiệm. Ngược lại Tarjan đánh số thành phần theo thứ tự tô pô ngược,
// nên chọn x đúng khi comp[x] < comp[¬x] (x nằm "sau" ¬x trong thứ tự tô pô).
#include <bits/stdc++.h>
using namespace std;

int n, m;
int lit(int a) { return a > 0 ? 2 * (a - 1) : 2 * (-a - 1) + 1; }   // đỉnh của literal; phủ định là ^1

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHONCA.INP", "r")) {
        freopen("CHONCA.INP", "r", stdin);
        freopen("CHONCA.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> m;
    int N = 2 * n;
    vector<vector<int>> adj(N);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        adj[lit(a) ^ 1].push_back(lit(b));             // @canh
        adj[lit(b) ^ 1].push_back(lit(a));
    }
    vector<int> num(N, 0), low(N, 0), it(N, 0), comp(N, 0), st, stk;
    vector<char> onStk(N, 0);
    int timer = 0, cnt = 0;
    for (int s = 0; s < N; s++) {
        if (num[s]) continue;
        num[s] = low[s] = ++timer;                     // @goc
        st.push_back(s);
        stk.push_back(s);
        onStk[s] = 1;
        while (!st.empty()) {
            int u = st.back();
            if (it[u] < (int)adj[u].size()) {
                int v = adj[u][it[u]++];
                if (!num[v]) {
                    num[v] = low[v] = ++timer;         // @cay
                    st.push_back(v);
                    stk.push_back(v);
                    onStk[v] = 1;
                } else if (onStk[v]) {
                    low[u] = min(low[u], num[v]);      // @nguoc
                }
                continue;
            }
            st.pop_back();
            if (!st.empty()) low[st.back()] = min(low[st.back()], low[u]);   // @cap-nhat
            if (low[u] == num[u]) {
                cnt++;
                while (true) {
                    int x = stk.back();
                    stk.pop_back();
                    onStk[x] = 0;
                    comp[x] = cnt;                     // @tach
                    if (x == u) break;
                }
            }
        }
    }
    string ans;
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) {          // @mau-thuan
            cout << "NO\n";
            return 0;
        }
        ans += comp[2 * i] < comp[2 * i + 1] ? '1' : '0';   // @gan
    }
    cout << "YES\n";                                   // @in
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
