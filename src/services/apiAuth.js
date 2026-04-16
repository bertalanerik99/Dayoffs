import supabase, { supabaseUrl } from "./supabase";

export async function signup1({ fullName, email, password }) {
  //régi változat, használaton kivül van
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });
  if (error) {
    throw new Error(error.message);
  }

  return data;
}
export async function signup({ fullName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });
  if (error) {
    throw new Error(error.message);
  }
  if (data?.user) {
    const userId = data.user.id;
    const { error: roleError } = await supabase
      .from("Eligibility")
      .insert([
        { userRight: "user", UID: userId, Name: fullName, Email: email },
      ])
      .select();
    if (roleError) throw new Error(roleError.message);
  }

  return data;
}

export async function updateCurrentUser({ password, fullName, avatar }) {
  let updateData;
  if (password) updateData = { password };
  if (fullName) updateData = { data: { fullName } };
  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) {
    throw new Error(error.message);
  }
  if (!avatar) {
    return data;
  }

  const fileName = `avatar-${data.user.id}-${Math.random()}`;
  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);
  if (storageError) {
    throw new storageError(error.message);
  }
  const { data: updatedUser, error: error2 } = await supabase.auth.updateUser({
    data: {
      avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
    },
  });
  if (error2) {
    throw new Error(error2.message);
  }
  return updatedUser;
}

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });
  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) {
    return null;
  }
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}
export async function getAllUsers() {
  const { data, error } = await supabase
    .from("Eligibility")
    .select("*")
    .eq("userRight", "user");

  if (error) {
    throw new Error(error.message);
  }
  return { data, error };
}
export async function getRmainder() {
  const { data, error } = await supabase
    .from("Eligibility")
    .select("Remainder , Email");

  if (error) {
    throw new Error(error.message);
  }
  return { data, error };
}
export async function resetPassword(email) {
  let { data, error } = await supabase.auth.resetPasswordForEmail(email);
  if (error) {
    throw new Error(error.message);
  }
  return { data, error };
}
export async function newPassword(newpassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newpassword,
  });
  return { data, error };
}
export async function getRemainderForChange({ UID }) {
  const { data, error } = await supabase
    .from("Eligibility")
    .select("Remainder")
    .eq("UID", UID);

  if (error) {
    throw new Error(error.message);
  }
  return { data, error };
}
export async function changeRemainder({ UID, remainder }) {
  console.log(remainder);
  const { data, error } = await supabase
    .from("Eligibility")
    .update({ Remainder: remainder })
    .eq("UID", UID)
    .select();
  if (error) {
    throw new Error("There was a problem during the process");
  }
  return { data, error };
}
