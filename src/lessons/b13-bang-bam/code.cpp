// B13. Bảng băm tự cài đặt, xử lý va chạm bằng chuỗi móc nối: thêm, xóa, hỏi có hay không
#include <bits/stdc++.h>
using namespace std;

const int M = 200003;  // số ô: số nguyên tố, cùng cỡ với số thao tác
vector<int> bucket[M];  // mỗi ô là một chuỗi các khóa có cùng giá trị băm

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BANGBAM.INP", "r")) {
        freopen("BANGBAM.INP", "r", stdin);
        freopen("BANGBAM.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        int type, x;
        cin >> type >> x;
        vector<int> &b = bucket[x % M];                    // @bam
        int pos = -1;
        for (int i = 0; i < (int)b.size(); i++)
            if (b[i] == x) { pos = i; break; }             // @tim
        if (type == 1) {
            if (pos < 0) b.push_back(x);                   // @them
        } else if (type == 2) {
            if (pos >= 0) { b[pos] = b.back(); b.pop_back(); }  // @xoa
        } else {
            cout << (pos >= 0 ? 1 : 0) << '\n';            // @hoi
        }
    }
    return 0;
}
